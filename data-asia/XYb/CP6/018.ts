import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "中国の 言い伝えにある 伝説の ポケモン。 ものすごい スピードで 走るという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },
	level: 45,

	abilities: [
		{
			type: "Ability",
			name: { ja: "バーニングロード" },
			effect: {
				ja: "この特性は、自分の番に1回、このポケモンがベンチからバトル場に出たとき使える。自分の場のポケモンについている炎エネルギーを好きなだけ選び、このポケモンにつけ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "しゃくねつのいぶき" },
			damage: 150,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562474,
				tcgplayer: 606072,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [59],
}

export default card
