import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキーV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "くろいまなざし" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "げっこうのやいば" },
			damage: "80+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにダメカンがのっているなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570546 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [197],
}

export default card
