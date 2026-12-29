import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "メタグロス" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "メタングが 合体して 生まれた。 ４つの 脳を 持つ メタグロスは スーパーコンピュータ並みの 知能。" },
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "マグネットワープ" },
			effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。その後、相手は相手自身のバトルポケモンをベンチポケモンと入れ替える。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "アイアンキャノン" },
			damage: "80+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている鋼エネルギーをすべてトラッシュしてよい。その場合、80ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563561,
				tcgplayer: 603952,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563561,
				tcgplayer: 603952,
			},
		},
	],
	rarity: "Rare",
	dexId: [376],
}

export default card
