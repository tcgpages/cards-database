import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "莫魯貝可"
	},

	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: {
		'zh-tw': "無論怎麼吃都會馬上肚子餓。十分珍愛自己用電烘烤過的種子，隨時都帶在身上。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "瞄準電光"
		},

		effect: {
			'zh-tw': "對手的1隻寶可夢受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "モルペコ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "どんなに 食べても すぐに お腹が すく。 電気で ローストした タネを 大切に 持ち歩く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねらってスパーク" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564208,
				tcgplayer: 596203,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [877],
}

export const localized = { ja }
export default card