import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ミロカロス",
		'zh-tw': "美納斯"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "ミロカロスの 美しい 姿を 見た 者は 荒んだ 心が 癒されると いわれている。",
		'zh-tw': "據說目睹了美納斯美麗身姿的人，心中一切的憤恨都能得到撫慰。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "しずくのまもり",
			'zh-tw': "水滴守護"
		},

		effect: {
			ja: "このポケモンがいるかぎり、このカードの持ち主とその手札は、相手が手札からサポートを出して使ったとき、その効果を受けない。",
			'zh-tw': "只要這隻寶可夢在場上，對手從手牌使出支援者時，這張卡的持有人與其手牌不會受到其效果的影響。"
		}
	}],

	attacks: [{
		name: {
			ja: "ダブルスマッシュ",
			'zh-tw': "雙重粉碎"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×70ダメージ。",
			'zh-tw': "擲2次硬幣，造成正面出現的次數×70點傷害。"
		},

		damage: "70×",
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ヒンバス" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570486 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [350]
}

export default card