import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ゾロア" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "人や ほかの ポケモンに 化ける。 自分の 正体を 隠すことで 危険から 身を 守っているのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あまえごえ" },
			cost: ["Darkness"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "ダークエッジ" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563424,
				tcgplayer: 604125,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563424 },
		},
	],
	rarity: "Common",
	dexId: [570],
}

export default card
