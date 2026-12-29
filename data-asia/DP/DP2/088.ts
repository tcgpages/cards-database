import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ハピナス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "よわった ポケモンを なおるまで かんびょうする やさしい ポケモン。 かなしい きもちを キャッチする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラッキー" },
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "やさしいたまご" },
			effect: {
				ja: "このポケモンの進化前に「ピンプク」のカードがあるなら、自分の番に1回使える。このポケモンについているエネルギーの数ぶんまで、自分の手札を山札にもどし、山札を切る。その後、もどした枚数ぶんのカードを山札から引く。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ハッピーチャンス" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "自分のエネルギー×10ダメージを追加。のぞむなら、ダメージを与える前に、トラッシュの基本エネルギーを1枚、自分につけてよい。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699082,
				tcgplayer: 605812,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699082,
				tcgplayer: 605812,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [242],
}

export default card
