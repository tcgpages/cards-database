import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "アブソル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "災害の 予兆を 感じると 姿を 見せる ために 災いを 呼ぶ ポケモンと 誤解されていた。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "カースドアイズ" },
			effect: { ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。相手のポケモン1匹にのっているダメカンを3個選び、相手の別のポケモン1匹にのせ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "マッハクロー" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563643,
				tcgplayer: 603805,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563643 },
		},
	],
	rarity: "Rare",
	dexId: [359],
}

export default card
