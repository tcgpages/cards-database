import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "ガマガル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "水中と 地上で 生活。 長く ネバネバした 舌で 獲物を 絡めて 捕らえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "オタマロ" },

	attacks: [
		{
			name: { ja: "バブルこうせん" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604693,
				cardmarket: 569390,
			},
		},
	],
	rarity: "None",
	dexId: [536],
}

export default card
