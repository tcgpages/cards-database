import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "あふれるほどの 電気エネルギーを 体内に ためこんでいるので 少しの 刺激で 爆発する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	attacks: [
		{
			name: { ja: "れんぞくころがり" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "エナジーボム" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているすべてのエネルギーを、ベンチポケモンに好きなようにつけ替えてよい。" },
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
				cardmarket: 563629,
				tcgplayer: 603824,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563629,
				tcgplayer: 603824,
			},
		},
	],
	rarity: "Common",
	dexId: [101],
}

export default card
