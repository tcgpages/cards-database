import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "お腹の 泡のような 模様は 水の 中で 自分の 姿を カモフラージュ してくれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "バブルこうせん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ばかぢから" },
			damage: "60+",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、30ダメージを追加してよい。その場合、このポケモンにも30ダメージ。" },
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
				cardmarket: 563802,
				tcgplayer: 603727,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563802,
				tcgplayer: 603727,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [184],
}

export default card
