import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "深い 眠りに 誘う 力で 人や ポケモンに 悪夢を 見せて 自分の 縄張りから 追い出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ディープワインド" },
			damage: "60+",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンがねむりなら、60ダメージを追加し、このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 601942,
				cardmarket: 552884,
			},
		},
	],
	rarity: "Promo",
	dexId: [491],
}

export default card
