import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ワルビアル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Darkness"],

	description: { ja: "出会った 獲物は 逃がさない。 自動車の ボディを 食いちぎる 強力な アゴを 持つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワルビル" },

	attacks: [
		{
			name: { ja: "くらいつく" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
		{
			name: { ja: "つけあがる" },
			damage: "40×",
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分がすでにとったサイドの枚数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569280,
				tcgplayer: 601399,
			},
		},
	],
	rarity: "Rare",
	dexId: [553],
}

export default card
