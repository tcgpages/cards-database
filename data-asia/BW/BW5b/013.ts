import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "トドグラー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "なんでも 鼻の 上で 回す クセを 持つ。 回しながら においや 感触を 覚えるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマザラシ" },

	attacks: [
		{
			name: { ja: "アイスボール" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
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
				cardmarket: 569087,
				tcgplayer: 601507,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569087 },
		},
	],
	rarity: "Common",
	dexId: [364],
}

export default card
