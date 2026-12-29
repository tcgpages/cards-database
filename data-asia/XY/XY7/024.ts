import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "レジアイス" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "氷河期に できた 氷で 体が 作られている。 マイナス２００度の 冷気を 操る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "レジストブリザード" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは「ポケモンEX」からワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563536,
				tcgplayer: 603966,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563536,
				tcgplayer: 603966,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [378],
}

export default card
