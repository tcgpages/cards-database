import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ボクレー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "腐った 切り株に 魂が 宿り ポケモンに なった。 人の 寄りつかない 森に 住む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: ["Psychic"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "ひっかける" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564518,
				tcgplayer: 603106,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564518,
				tcgplayer: 603106,
			},
		},
	],
	rarity: "Common",
	dexId: [708],
}

export default card
