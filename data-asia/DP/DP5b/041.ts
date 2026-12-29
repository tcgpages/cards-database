import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アノプス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "かせきから ふっかつした ポケモンの せんぞの いっしゅ。うみで くらし ツメで えものを つかまえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツメの化石" },
	level: 29,

	attacks: [
		{
			name: { ja: "ガードクロー" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "シザークロス" },
			damage: "30+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698404,
				tcgplayer: 606948,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698404,
				tcgplayer: 606948,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [347],
}

export default card
