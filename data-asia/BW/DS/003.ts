import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ハクリュー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: { ja: "全身が オーラに 包まれるとき まわりの 天気が 一変する。 海や 湖に 住むという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミニリュウ" },

	attacks: [
		{
			name: { ja: "しっぽではたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "りゅうのはどう" },
			damage: 70,
			cost: ["Grass", "Lightning", "Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569190,
				tcgplayer: 602826,
			},
		},
	],
	rarity: "None",
	dexId: [148],
}

export default card
