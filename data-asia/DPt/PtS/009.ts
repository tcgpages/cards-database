import { Card } from "../../../interfaces"
import Set from "../PtS"

const card: Card = {
	set: Set,
	name: { ja: "スカンプー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "はなが まがるほど ひどい においの えきたいを おしりから ふきだして おそってきた てきを おいはらう。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "どくガス" },
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676449,
				tcgplayer: 607936,
			},
		},
	],
	rarity: "None",
	dexId: [434],
}

export default card
