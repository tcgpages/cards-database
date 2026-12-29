import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ヤドキングVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Darkness"],
	stage: "VMAX",
	evolveFrom: { ja: "ガラル ヤドキングV" },

	attacks: [
		{
			name: { ja: "ダイゲキドク" },
			damage: 10,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。このどくでのせるダメカンの数は12個になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570453 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [199],
}

export default card
