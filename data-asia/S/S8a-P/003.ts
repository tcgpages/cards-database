import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "体が重たく、のしかかって相手を気絶させる。ピンチのときは、カラにかくれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },
	level: "52",

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "40+",
			cost: ["Water", "Water", "Water"],
			effect: { ja: "「水」エネルギーを1つ追加すると、10ダメージ追加できる。(追加は2つまで)" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594619 },
		},
	],
	rarity: "Classic Collection",
	dexId: [9],

	abilities: [
		{
			type: "Pokemon Power",
			name: { ja: "あまごい" },
			effect: { ja: "カメックスは自分の「水」ポケモンに対して、手札の「水」エネルギーを1度に何枚でもつけることができる。「ねむり・マヒ・こんらん」状態の時には使えない。" },
		},
	],
}

export default card
