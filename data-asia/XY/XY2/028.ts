import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ルクシオ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "１発で 気絶させるほどの 電流を ツメから 流す。 数匹の グループで 暮らす。" },
	stage: "Stage1",
	evolveFrom: { ja: "コリンク" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキカウンター" },
			damage: "40×",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "相手がすでにとったサイドの枚数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564331,
				tcgplayer: 603369,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564331 },
		},
	],
	rarity: "Common",
	dexId: [404],
}

export default card
