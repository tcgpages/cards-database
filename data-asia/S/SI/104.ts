import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "グレイシアVMAX",
		'zh-tw': "冰伊布VMAX"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 310,
	types: ["Water"],
	stage: "VMAX",

	abilities: [{
		type: "Ability",

		name: {
			ja: "クリスタルヴェール",
			'zh-tw': "水晶之幕"
		},

		effect: {
			ja: "このポケモンは、相手の「ポケモンVMAX」（「グレイシアVMAX」をのぞく）からワザのダメージを受けない。",
			'zh-tw': "這隻寶可夢不會受到對手的「寶可夢【VMAX】」（「冰伊布【VMAX】」 除外）招式的傷害。"
		}
	}],

	attacks: [{
		name: {
			ja: "ダイツララ",
			'zh-tw': "極巨冰柱"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 150,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "グレイシアV" },
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 587814,
				tcgplayer: 595643,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [471]
}

export default card