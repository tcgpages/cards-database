import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "バンギラスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
		{
			name: { ja: "グラウンドブレイク" },
			damage: 130,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563554,
				tcgplayer: 603982,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563554,
				tcgplayer: 603982,
			},
		},
	],
	rarity: "Double rare",
	dexId: [248],
}

export default card
