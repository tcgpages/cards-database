import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "メタモン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "へんしんは かんぺき なのだが わらわされて ちからが ぬけると へんしんは とけてしまう。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "メタモリック" },
			effect: { ja: "相手がベンチに出せるポケモンの数は、4匹までになる。相手のベンチポケモンが5匹いるなら、相手はベンチポケモン1匹と、ついているすべてのカードを、トラッシュ。" },
		},
	],

	attacks: [
		{
			name: { ja: "とがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 668849 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668849 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668849 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668849 },
		},
	],
	rarity: "Rare",
	dexId: [132],
}

export default card
