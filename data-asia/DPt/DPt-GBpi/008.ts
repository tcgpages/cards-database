import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "みみは とても デリケートらしく やさしく ていねいに さわらないと しなやかな あしで けられてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },
	level: 34,

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "うしろげり" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678421,
				tcgplayer: 608975,
			},
		},
	],
	rarity: "None",
	dexId: [428],
}

export default card
