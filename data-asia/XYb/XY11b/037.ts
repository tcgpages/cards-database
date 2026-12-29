import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 100,
	types: ["Fairy", "Water"],

	description: { ja: "お腹の 泡のような 模様は 水の 中で 自分の 姿を カモフラージュ してくれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "じゃれつく" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "バブルドレイン" },
			damage: 80,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562596,
				tcgplayer: 603268,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562596 },
		},
	],
	rarity: "Uncommon",
	dexId: [184],
}

export default card
