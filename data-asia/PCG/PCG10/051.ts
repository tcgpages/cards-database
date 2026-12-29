import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "アノプス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ツメの化石" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かたいこうら" },
			effect: { ja: "このポケモンがワザによって受けるダメージは、「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "れんぞくぎり" },
			damage: "10+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを3回投げる。オモテが1回なら、10ダメージを追加する。オモテが2回なら、30ダメージを追加する。すべてオモテなら、50ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765726,
				tcgplayer: 609290,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765726 },
		},
	],
	rarity: "Uncommon",
	dexId: [347],
}

export default card
