import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "バイウールーV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "やわらかウール" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "リベンジバースト" },
			damage: "120+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手がすでにとったサイドの枚数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570259 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
	dexId: [832],
}

export default card
