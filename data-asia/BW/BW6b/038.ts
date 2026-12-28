import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "イワパレス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "テリトリー 争いの ときに 背負っている 岩を 壊されると 不安を 感じて 弱っていく。" },
	stage: "Stage1",
	evolveFrom: { ja: "イシズマイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "がんじょう" },
			effect: { ja: "このポケモンのHPがまんたんの状態で、ワザのダメージを受けてきぜつする場合、このポケモンはきぜつせず、残りHPが「10」の状態で場に残る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ストーンエッジ" },
			damage: "70+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568485,
				tcgplayer: 601642,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568485,
				tcgplayer: 601642,
			},
		},
	],
	rarity: "Rare",
	dexId: [558],
}

export default card
