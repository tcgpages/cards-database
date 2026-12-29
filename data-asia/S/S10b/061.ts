import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ビーダル",
		'zh-tw': "大尾狸"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: {
		ja: "川を 木の幹や 泥の ダムで せき止めて 住処を 作る。 働き者として 知られている。",
		'zh-tw': "用樹幹和泥巴築起水壩，堵住河流建造住所。以勤勞而聞名。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "あんしんダム",
			'zh-tw': "安心水壩"
		},

		effect: {
			ja: "このポケモンがベンチにいるかぎり、自分の山札は、相手のワザ・特性・グッズ・サポートによる、山札をトラッシュするカードの効果を受けない。",
			'zh-tw': "只要這隻寶可夢在備戰區，自己的牌庫不會受到對手的招式・特性・物品・支援者的卡牌效果影響而丟棄牌庫。"
		}
	}],

	attacks: [{
		name: {
			ja: "ぶちかます",
			'zh-tw': "頭突"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	evolveFrom: { ja: "ビッパ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576665 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [400]
}

export default card