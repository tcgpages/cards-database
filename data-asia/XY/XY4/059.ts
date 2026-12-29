import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "シュバルゴ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "チョボマキから 奪った 殻で 体を 覆い ガードしながら ２本の ヤリで 突いてくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "カブルモ" },

	attacks: [
		{
			name: { ja: "つきやぶる" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
		{
			name: { ja: "スパイラルラッシュ" },
			damage: "60+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564017,
				tcgplayer: 603559,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564017 },
		},
	],
	rarity: "Uncommon",
	dexId: [589],
}

export default card
