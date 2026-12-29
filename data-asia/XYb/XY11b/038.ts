import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "リンクブラスト" },
			damage: "30+",
			cost: ["Fairy", "Colorless"],
			effect: { ja: "このポケモンと相手のバトルポケモンについているエネルギーの数が同じなら、70ダメージを追加。" },
		},
		{
			name: { ja: "ひかりのやいば" },
			damage: 120,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562597,
				tcgplayer: 603278,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562597 },
		},
	],
	rarity: "Double rare",
	dexId: [282],
}

export default card
