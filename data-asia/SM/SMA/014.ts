import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "アシレーヌGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 250,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "オシャマリ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "バブルビート" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンについている水エネルギーの数×20ダメージ追加。" },
		},
		{
			name: { ja: "うみなり" },
			damage: 120,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
		{
			name: { ja: "グランエコーGX" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、すべて回復する。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 565166,
				tcgplayer: 597571,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [730],
}

export default card
