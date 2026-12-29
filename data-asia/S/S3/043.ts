import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ガラル サニゴーンV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "むしばむオーラ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手は手札からエネルギーをポケモンにつけるたび、そのポケモンにダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ホロウミサイル" },
			damage: 60,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "ダメカン3個を、相手のベンチポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568749 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [864],
}

export default card
