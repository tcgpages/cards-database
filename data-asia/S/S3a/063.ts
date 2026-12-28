import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ドデカバシ" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "番いが 仲睦まじいことで 知られる。 縁起物 の 代わりに 結婚式に 連れて こられる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ケララッパ" },

	attacks: [
		{
			name: { ja: "エナジーカット" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ループキャノン" },
			damage: 160,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571982 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [733],
}

export default card
