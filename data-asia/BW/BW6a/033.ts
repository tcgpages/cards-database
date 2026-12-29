import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "メロエッタ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "メロエッタの 奏でる 旋律は 周りの ポケモンを 喜ばせたり 悲しませるほどの パワーがある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコキネシス" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージを追加。" },
		},
		{
			name: { ja: "エコーボイス" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「エコーボイス」のダメージは「+50」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568648,
				tcgplayer: 601583,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568648 },
		},
	],
	rarity: "Rare",
	dexId: [648],
}

export default card
