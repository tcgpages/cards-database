import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ヨルノズク" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ものごとを かんがえだすと くびを 180ど かいてん させて あたまの はたらきを たかめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホーホー" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ナイトスコープ" },
			effect: { ja: "自分の番に1回使える。相手の手札を見る。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608565,
				cardmarket: 566102,
			},
		},
	],
	rarity: "Promo",
	dexId: [164],
}

export default card
