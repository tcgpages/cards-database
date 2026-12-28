import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ナマズン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "沼の 底に 住処を 作る。 生き物なら 好き嫌いなく なんでも 食べてしまう 大食らい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドジョッチ" },

	attacks: [
		{
			name: { ja: "ドわすれ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けたポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "つきあげる" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563773 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563773,
				tcgplayer: 603801,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [340],
}

export default card
