import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ムクバード" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "森や 草原に 生息。 グループが 出くわすと なわばりを かけた 争いが はじまる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムックル" },

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563435,
				tcgplayer: 604119,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563435 },
		},
	],
	rarity: "Uncommon",
	dexId: [397],
}

export default card
