import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ホーホー" },
	illustrator: "Yumi",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "いつも きまった 時間になると 鳴きだすので 時計代わりに 連れ歩く トレーナーもいる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきかえす" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "つばさでうつ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568460 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [163],
}

export default card
