import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ボルトロス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "しっぽの トゲから 電撃を 撃ち出す。 イッシュ地方の 空を 飛び回り 雷を 落とす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じゅうでん" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から雷エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ディザスターボルト" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569942,
				tcgplayer: 600891,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 569942,
				tcgplayer: 600891,
			},
		},
	],
	rarity: "Rare",
	dexId: [642],
}

export default card
