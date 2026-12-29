import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ガラガラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "生まれたときから いつも 持っている ホネを 自在に 使いこなす。 性格は 凶暴だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラカラ" },

	attacks: [
		{
			name: { ja: "ボーンロック" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
		{
			name: { ja: "しんくうづき" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが抵抗力を持っているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569099,
				tcgplayer: 601539,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569099 },
		},
	],
	rarity: "Uncommon",
	dexId: [105],
}

export default card
