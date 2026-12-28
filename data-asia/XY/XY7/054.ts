import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Fairy"],

	description: { ja: "未来を 予知する 力を 持つ。 トレーナーを 守る ときに 最大 パワーを 発揮する。" },
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ブライトヒール" },
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「20」回復する。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "テレキネシス" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、50ダメージ。このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563566,
				tcgplayer: 603922,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563566 },
		},
	],
	rarity: "Rare",
	dexId: [282],
}

export default card
