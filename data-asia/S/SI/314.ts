import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "チルタリス",
		'zh-tw': "七夕青鳥"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "いざなうしらべ",
			'zh-tw': "勸誘曲調"
		},

		effect: {
			ja: "自分の番に1回使える。自分の山札からサポートを1枚選び、相手に見せる。残りの山札を切り、選んだカードを山札の上にもどす。",
			'zh-tw': "在自己的回合時，可使用1次。從自己的牌庫選擇1張支援者卡，給對手看過。重洗剩餘牌庫，將所選的卡放回牌庫上方。"
		}
	}],

	attacks: [{
		name: {
			ja: "かっくう",
			'zh-tw': "滑翔"
		},

		damage: 60,
		cost: ["Water", "Metal"]
	}],

	retreat: 0,
	regulationMark: "E",
	description: { ja: "晴れた日 綿雲に まぎれながら 大空を 自由に 飛び回り 美しい ソプラノで 歌う。" },
	evolveFrom: { ja: "チルット" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588024,
				tcgplayer: 595899,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595900 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [334]
}

export default card