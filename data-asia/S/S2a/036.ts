import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ヤバチャ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: { ja: "残され 冷えきった 紅茶に さみしがりやな 魂が 宿り ポケモンに なったと いわれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっそりのせる" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンに、ダメカンを2個のせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570309 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [854],
}

export default card
