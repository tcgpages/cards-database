import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "チラチーノの 体は 特別な 脂で 被われており パンチなど 相手の 攻撃を 受け流す。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "なめらかコート" },
			effect: { ja: "このポケモンがワザのダメージを受けるとき、自分はコインを1回投げる。オモテなら、このポケモンはそのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "エコーボイス" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「エコーボイス」のダメージは「+50」される。" },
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
				cardmarket: 567617,
				tcgplayer: 602845,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [573],
}

export default card
