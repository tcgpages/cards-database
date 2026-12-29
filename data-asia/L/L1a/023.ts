import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "アリゲイツ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "キバは ぬけても つぎから つぎに はえてくる。 いつも くちのなかには 48ぽんの キバが そろっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワニノコ" },

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "かじりつく" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669937,
				tcgplayer: 608025,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669937 },
		},
	],
	rarity: "Common",
	dexId: [159],
}

export default card
