import prisma from "../lib/prisma.js";

function hojeSemHorario(timeZone = "America/Sao_Paulo") {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const ano = Number(partes.find((p) => p.type === "year").value);
  const mes = Number(partes.find((p) => p.type === "month").value);
  const dia = Number(partes.find((p) => p.type === "day").value);

  return new Date(Date.UTC(ano, mes - 1, dia)); // meia-noite UTC
}

export async function regConsumo(req,res){
    console.log("Requisição recebida")
    try{
        const tiposPerm = ["GESTOR"]
        if(!tiposPerm.includes(req.user.tipo)){
            return res.status(403).json({ message:"Acesso não autorizado..." })
        }
        const data = hojeSemHorario()
        const ref = await prisma.cardapios.findUnique({
            where:{
                data_ref:data
            },
            select:{
                id_ref:true
            }
        })
        if (!ref) {
            return res.status(404).json({ message: "Não existe cardápio cadastrado para hoje" })
        }
        const {fabricados,sobras} = req.body
        await prisma.consumo.create({
            data:{
                fabricados:fabricados,
                sobras:sobras,
                id_ref:ref.id_ref
            }
        })
        return res.status(200).json({ message:"Consumo registrado com sucesso" })
    }catch(error){
        console.log(error)
        return res.status(500).json({ message:"Erro Interno no Servidor" })
    }
}

export async function listConsumo(req,res){
    try{
        const tiposPerm = ["GESTOR"]
        if(!tiposPerm.includes(req.user.tipo)){
            return res.status(403).json({message:"Acesso não autorizado"})
        }
        const data = hojeSemHorario()
        const primeiro = new Date(
            Date.UTC(
                data.getFullYear(),
                data.getMonth(),
                1
            ))
        const ultimo = new Date(
            Date.UTC(
                data.getFullYear(),
                data.getMonth() + 1,
                0
            )
        )
        const refs = await prisma.cardapios.findMany({
            where:{
                data_ref:{
                    gte:primeiro,
                    lte:ultimo
                }
            },
            select:{
                id_ref:true
            }
        }) 
        let ids_ref = refs.map(ref => ref.id_ref)
        const consumoTotal = await prisma.consumo.aggregate({
            where:{
                id_ref:{
                    in: ids_ref
                }
            },
            _sum:{
                fabricados: true,
                sobras:true
            }
        })
        if(consumoTotal._sum.fabricados == null || consumoTotal._sum.sobras == null){
            return res.status(200).json({message:"Não há cadastro de consumo neste mês"})
        }
        return res.status(200).json({consumoTotal:consumoTotal,totalRefs:refs.length})
    }catch(error){
        console.log(error)
        return res.status(500).json({message:"Erro Interno no Servidor"})
    }
}