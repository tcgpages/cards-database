import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "9ほんの うつくしい しっぽには 1000ねん いきるだけの ふしぎなエネルギーが つまっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "あぶりだす" },
			effect: { ja: "自分の番に1回使える。自分の手札の炎エネルギーを1枚トラッシュ。その後、自分の山札からカードを3枚引く。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "おにび" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670006,
				tcgplayer: 608248,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670006 },
		},
	],
	rarity: "Holo Rare",
	dexId: [38],
}

export default card
