import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "パルシェン",
		'zh-tw': "刺甲貝"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: {
		ja: "いちど 殻を 閉じてしまうと どんな 怪力の 持ち主でも 開けることは 不可能だ。",
		'zh-tw': "一旦牠把殼閉上， 無論是擁有什麼樣怪力的人 都無法將其打開。"
	},

	stage: "Stage1",

	attacks: [
		{
			name: {
				ja: "アクアスプリット",
				'zh-tw': "水分岔",
			},
			damage: 60,
			cost: ["Water", "Colorless"],
			effect: {
				ja: "相手のベンチポケモン2匹にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
				'zh-tw': "對手的2隻備戰寶可夢也各受到30點傷害。[在備戰區不計算弱點・抵抗力。]",
			},
		},
	],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "シェルダー" },
	abilities: [
		{
			type: "Ability",
			name: {
				ja: "シェルアーマー",
				'zh-tw': "硬殼盔甲",
			},
			effect: {
				ja: "このポケモンが受けるワザのダメージは「-30」される。",
				'zh-tw': "這隻寶可夢受到招式的傷害「-30」點。",
			},
		},
	],
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587789,
				tcgplayer: 595613,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [91]
}

export default card