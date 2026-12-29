import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "ブルーの ツル植物が からみあい 正体は 見えない。 近づくものに からみついてくる。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "しめつける" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "どくのこな" },
			damage: 30,
			cost: ["Grass", "Grass", "Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562464,
				tcgplayer: 606165,
			},
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
