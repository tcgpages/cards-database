import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "メガキラフロルex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "キラーメ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "トキシックジェム" },
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手のポケモン2匹に、それぞれ残りHPが「60」になるように、ダメカンをのせる。" },
		},
		{
			name: { ja: "だいかいてん" },
			damage: 250,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735219 },
		},
	],
	regulationMark: "J",
	rarity: "Double rare",
	dexId: [970],
}

export default card
