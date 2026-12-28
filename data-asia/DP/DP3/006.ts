import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カイロス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "2ほんの ツノで えものを はさんで ちぎれるまで はなさない。ちぎれない ときは かなたまで なげとばすのだ。" },
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "はさんでしめる" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "パワーギロチン" },
			damage: 100,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザのダメージは「10」になる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698774,
				tcgplayer: 605953,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698774,
				tcgplayer: 605953,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [127],
}

export default card
