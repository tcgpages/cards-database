import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "暗い 洞窟に 住処を 作り 鋭い ツメを 使って 宝石を 掘り出しては 食べる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "エナジーハント" },
			cost: ["Psychic"],
			effect: { ja: "コインを3回投げ、オモテの数ぶん、自分のトラッシュから基本エネルギーを選び、ベンチの「ポケモンEX」に好きなようにつける。" },
		},
		{
			name: { ja: "ツメできりさく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602052,
				cardmarket: 553454,
			},
		},
	],
	rarity: "Promo",
	dexId: [302],
}

export default card
