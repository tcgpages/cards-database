import { Card } from "../../../interfaces"
import Set from "../MPS08"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Basic",
	level: "69",

	attacks: [
		{
			name: { ja: "タイムコール" },
			cost: ["Metal"],
			effect: { ja: "自分の山札から、自分のポケモン1匹から進化する「進化カード」を1枚選び、そのポケモンの上にのせ、進化させる。その後、山札を切る。" },
		},
		{
			name: { ja: "ときのかけ" },
			damage: 100,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザのダメージは「50」になる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566539,
				tcgplayer: 613773,
			},
		},
	],
	rarity: "None",
	dexId: [483],
}

export default card
