import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "バクガメス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "背中の 甲羅は 爆発物。 うっかり 殴れば 大爆発。 お腹の 穴が 弱点。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598131,
				cardmarket: 468639,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [776],
}

export default card
