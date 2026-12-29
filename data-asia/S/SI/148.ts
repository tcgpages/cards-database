import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エレザード",
		'zh-tw': "光電傘蜥"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "かじる",
			'zh-tw': "咬"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "エレキバレット",
			'zh-tw': "電氣子彈"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 60,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "襟巻を 広げて 太陽光を 浴びると 大都会で 使われる 電気を １匹で 発電する。" },
	evolveFrom: { ja: "エリキテル" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587858,
				tcgplayer: 595700,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595701 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [695]
}

export default card