import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "エレキブル" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "電気を いっぱいに ためると ２本の ツノの あいだで 激しく 青白い 火花を 散らす。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレブー" },

	attacks: [
		{
			name: { ja: "タッグスパーク" },
			damage: "20+",
			cost: ["Lightning"],
			effect: { ja: "自分の「ブーバーン」についているエネルギーの数×20ダメージを追加。" },
		},
		{
			name: { ja: "ギガボルト" },
			damage: "60+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。ウラなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564083,
				tcgplayer: 603461,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564083 },
		},
	],
	rarity: "Uncommon",
	dexId: [466],
}

export default card
