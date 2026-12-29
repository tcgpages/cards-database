import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "トリミアン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ボサボサの 体毛を 刈りこむと 姿が 美しくなる だけでなく 身体の キレが 良くなるのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ファーコート" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "エナジーカット" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564480,
				tcgplayer: 603167,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564480,
				tcgplayer: 603167,
			},
		},
	],
	rarity: "Rare",
	dexId: [676],
}

export default card
